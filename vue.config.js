module.exports = {
    publicPath: '/annualcal',
    pages: {
        index: {
            // entry for the page
            entry: 'src/main.js',
            title: 'AnnuCal',
        },
    },
    devServer: {
        port: 8080,
        hot: false,
        liveReload: true,
    }, configureWebpack: config => {
        config.watchOptions = {
            aggregateTimeout: 500,
            ignored: ['node_modules'],
        };
    }
};
