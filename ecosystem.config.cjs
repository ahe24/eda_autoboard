require('dotenv/config');

module.exports = {
    apps: [
        {
            name: process.env.APP_NAME || 'eda_bd_chk',
            script: 'server.js',
            interpreter: 'node',
            env: {
                PORT: process.env.PORT || 8400,
                HOST: process.env.HOST || '0.0.0.0',
                NODE_ENV: 'production',
            },
        },
    ],
};
