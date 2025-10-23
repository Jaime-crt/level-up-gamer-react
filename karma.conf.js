
const path = require("path");

module.exports = function(config) {
  config.set({
    frameworks: ["jasmine"],
    files: [
     
      "test/index.test.js"
    ],
    preprocessors: {
      "test/index.test.js": ["webpack", "sourcemap"]
    },
    webpack: {
      mode: "development",
      resolve: {
        extensions: [".js", ".jsx"]
      },
      module: {
        rules: [
          {
            test: /\.jsx?$/,
            exclude: /node_modules/,
            use: {
              loader: "babel-loader"
            }
          },
          {
            test: /\.css$/i,
            use: ["style-loader", "css-loader"]
          },
          {
            test: /\.(png|jpg|jpeg|svg|gif)$/i,
            type: "asset/inline"
          }
        ]
      },
      devtool: "inline-source-map"
    },
    webpackMiddleware: {
      stats: "errors-only"
    },
    reporters: ["spec", "coverage"],
    coverageReporter: {
      type: "html",
      dir: "coverage/"
    },
    browsers: ["ChromeHeadless"],
    singleRun: true,
    concurrency: Infinity
  });
};
