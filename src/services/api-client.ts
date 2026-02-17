import axios from 'axios';

export default axios.create({
    baseURL: 'https://api.rawg.io/api',
    params: {
        key: 'ff0304be53ad40968d579e26ee4563f6',
    },
});
