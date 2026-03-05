const fs = require('fs').promises;

const accountsData = () => new Promise(async (resolve) => {
    try {
        var data = await fs.readdir('../src/accounts.json');
        data = JSON.parse(data);

        resolve({
            code: 200,
            status: 'success',
            message: '[+] account data retrieved successfully',
            data: data
        });
    } catch (error) {
        var data = [];
        await fs.writeFile('../src/accounts.json', JSON.stringify(data, null, 2));

        resolve({
            code: 200,
            status: 'success',
            message: '[+] account file created successfully',
            data: data
        });
    }
});

const login = () => new Promise(async (resolve) => {
    try {

    } catch (error) {

    }
});
