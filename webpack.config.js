const path = require('path');
const HtmlWebpackPlugin     = require('html-webpack-plugin');
const MiniCssExtractPlugin  = require('mini-css-extract-plugin');
const CssMinimizerPlugin    = require('css-minimizer-webpack-plugin');
const TerserPlugin          = require('terser-webpack-plugin');

module.exports = (env, argv) => {
  const isDev = argv.mode === 'development';

  return {
    // ── Entry point ───────────────────────────────────────────
    entry: './src/ts/main.ts',

    // ── Output ───────────────────────────────────────────────
    output: {
      path: path.resolve(__dirname, 'dist'),
      filename: isDev ? 'js/bundle.js' : 'js/bundle.[contenthash:8].js',
      clean: true,
      publicPath: '/',
    },

    // ── Source maps ──────────────────────────────────────────
    devtool: isDev ? 'source-map' : false,

    // ── Dev server ───────────────────────────────────────────
    devServer: {
      static: {
        directory: path.resolve(__dirname, 'public'),
        publicPath: '/',
      },
      hot: true,
      port: 3000,
      open: true,
      historyApiFallback: true,
      compress: true,
      client: {
        overlay: { errors: true, warnings: false },
      },
    },

    // ── Module resolution ────────────────────────────────────
    resolve: {
      extensions: ['.ts', '.js', '.scss'],
      alias: {
        '@': path.resolve(__dirname, 'src'),
        '@ts': path.resolve(__dirname, 'src/ts'),
        '@scss': path.resolve(__dirname, 'src/scss'),
      },
    },

    // ── Loaders ──────────────────────────────────────────────
    module: {
      rules: [
        // TypeScript
        {
          test: /\.ts$/,
          use: 'ts-loader',
          exclude: /node_modules/,
        },
        // SCSS → CSS
        {
          test: /\.scss$/,
          use: [
            isDev ? 'style-loader' : MiniCssExtractPlugin.loader,
            {
              loader: 'css-loader',
              options: { sourceMap: isDev },
            },
            {
              loader: 'sass-loader',
              options: {
                api: 'modern',
                sourceMap: isDev,
                sassOptions: { style: isDev ? 'expanded' : 'compressed' },
              },
            },
          ],
        },
        // Images & fonts
        {
          test: /\.(png|jpg|jpeg|gif|svg|ico|webp)$/i,
          type: 'asset/resource',
          generator: { filename: 'assets/images/[name].[hash:8][ext]' },
        },
        {
          test: /\.(woff|woff2|eot|ttf|otf)$/i,
          type: 'asset/resource',
          generator: { filename: 'assets/fonts/[name].[hash:8][ext]' },
        },
      ],
    },

    // ── Plugins ───────────────────────────────────────────────
    plugins: [
      new HtmlWebpackPlugin({
        template: './src/index.html',
        filename: 'index.html',
        inject: 'body',
        minify: !isDev ? {
          removeComments: true,
          collapseWhitespace: true,
          removeAttributeQuotes: false,
        } : false,
      }),
      ...(!isDev ? [
        new MiniCssExtractPlugin({
          filename: 'css/styles.[contenthash:8].css',
        }),
      ] : []),
    ],

    // ── Optimisation ─────────────────────────────────────────
    optimization: {
      minimize: !isDev,
      minimizer: [
        new TerserPlugin({
          terserOptions: {
            compress: { drop_console: false },
            format:   { comments: false },
          },
          extractComments: false,
        }),
        new CssMinimizerPlugin(),
      ],
      splitChunks: {
        chunks: 'all',
        cacheGroups: {
          vendor: {
            test: /[\\/]node_modules[\\/]/,
            name: 'vendors',
            chunks: 'all',
            filename: isDev ? 'js/vendors.js' : 'js/vendors.[contenthash:8].js',
          },
        },
      },
    },

    // ── Performance hints ─────────────────────────────────────
    performance: {
      hints: isDev ? false : 'warning',
      maxEntrypointSize: 512000,
      maxAssetSize: 512000,
    },
  };
};
