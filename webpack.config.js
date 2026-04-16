const path = require('path')
const webpack = require('webpack')
const { CleanWebpackPlugin } = require('clean-webpack-plugin')
const HTMLWebpackPlugin = require('html-webpack-plugin')
const CopyPlugin = require('copy-webpack-plugin')
const MiniCssExtractPlugin = require('mini-css-extract-plugin')

const isProd = process.env.NODE_ENV === 'production'
const isDev = !isProd
const fileName = (ext) => (isDev ? `[name].${ext}` : `[name].[hash].${ext}`)

const jsLoaders = () => {
  const loaders = [
    {
      loader: 'babel-loader',
      options: {
        targets: 'defaults',
        presets: [['@babel/preset-env']],
        plugins: ['@babel/plugin-transform-class-properties'],
      },
    },
  ]
  // if (isDev) {
  //   loaders.push('eslint-loader')
  // }
  return loaders
}

module.exports = {
  context: path.resolve(__dirname, 'src'),
  mode: 'development',
  entry: './index.js',
  output: {
    filename: fileName('js'),
    path: path.resolve(__dirname, 'dist'),
  },
  resolve: {
    extensions: ['.js'],
    alias: {
      '@': path.resolve(__dirname, 'src'),
      '@core': path.resolve(__dirname, 'src/core'),
    },
  },
  devtool: isDev ? 'source-map' : false,
  devServer: {
    port: 3000,
    hot: isDev,
    static: {
      directory: path.resolve(__dirname, 'public'),
      watch: true,
    },
    watchFiles: {
      paths: [path.resolve(__dirname, 'src', '**/*')],
      options: {
        ignored: [path.resolve(__dirname, 'dist', '**/*')],
      },
    },
  },
  plugins: [
    new HTMLWebpackPlugin({
      template: 'index.html',
    }),
    new MiniCssExtractPlugin({
      filename: fileName('css'),
    }),
    ...(isProd ? [new CleanWebpackPlugin()] : []),
    ...(isProd
      ? [
          new CopyPlugin({
            patterns: [
              {
                from: path.resolve(__dirname, 'public/favicon.ico'),
                to: path.resolve(__dirname, 'dist'),
              },
            ],
          }),
        ]
      : []),
    new webpack.DefinePlugin({
      'process.env.NODE_ENV': JSON.stringify(process.env.NODE_ENV),
    }),
  ],
  module: {
    rules: [
      {
        test: /\.s[ac]ss$/i,
        use: [MiniCssExtractPlugin.loader, 'css-loader', 'sass-loader'],
      },
      {
        test: /\.(?:js|mjs|cjs)$/,
        exclude: /node_modules/,
        use: jsLoaders(),
      },
    ],
  },
}
