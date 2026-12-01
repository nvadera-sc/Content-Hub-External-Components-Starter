/// <reference path="node_modules/webpack-dev-server/types/lib/Server.d.ts"/>
import { globSync } from "glob";
import { dirname, relative, resolve } from "path";
import { Configuration, DefinePlugin } from "webpack";

// The shared global stylesheet is prepended to every entry so each bundle embeds it.
const entries = globSync("./src/modules/!(_*)/**/index.{jsx,tsx}").map(entryPath => [dirname(relative("./src/modules", entryPath)), ["./src/styles/globals.css", `./${entryPath}`]]);

const getConfig = (env: any): Configuration => ({
  mode: "production",
  performance: {
    hints: env.WEBPACK_SERVE ? false : "warning",
  },
  entry: Object.fromEntries(entries),
  devServer: {
    allowedHosts: "all",
    headers: {
      "Access-Control-Allow-Origin": "*",
    },
    host: "localhost",
    hot: false,
    client: {
      overlay: false,
    },
    webSocketServer: false,
    onListening(devServer) {
      const address = devServer.server?.address();
      if (address && typeof address !== "string") {
        console.log("\nContent Hub entrypoints:");
        for (const [name] of entries) {
          console.log(`http://localhost:${address.port}/${name}.js`);
        }
      }
    },
  },
  module: {
    rules: [
      {
        test: /\.module\.css$/i,
        use: [
          "style-loader",
          {
            loader: "css-loader",
            options: {
              modules: {
                namedExport: false,
                exportLocalsConvention: "as-is",
              },
              importLoaders: 1,
            },
          },
          "postcss-loader",
        ],
        exclude: /node_modules/,
      },
      {
        test: /\.css$/i,
        exclude: [/node_modules/, /\.module\.css$/i],
        sideEffects: true,
        use: ["style-loader", { loader: "css-loader", options: { importLoaders: 1 } }, "postcss-loader"],
      },
      {
        test: /\.tsx?$/,
        use: "ts-loader",
        exclude: /node_modules/,
      },
    ],
  },
  resolve: {
    alias: {
      "@": resolve(__dirname, "src"),
    },
    extensions: [".tsx", ".ts", ".js"],
    fallback: { https: false },
  },
  plugins: [
    new DefinePlugin({
      BUILD_FOR_PORTAL_ASSET: JSON.stringify(env.buildforportalasset),
    }),
  ],
  output: {
    filename: "[name].js",
    path: resolve(__dirname, "dist"),
    library: {
      type: "module",
    },
  },
  experiments: {
    outputModule: true,
  },
});

export default getConfig;
