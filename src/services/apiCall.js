import Freecurrencyapi from '@everapi/freecurrencyapi-js';

const api_key = import.meta.env.VITE_API_KEY;

const freecurrencyapi = new Freecurrencyapi(api_key);

const currencyPrice = async (base_currency, currencies) => {
    try {
        const response = await freecurrencyapi.latest({
            base_currency: base_currency,
            currencies: currencies
        });
        return response;
    } catch (error) {
        console.error('Error fetching currency data:', error);
        throw error;
    }
};

export default currencyPrice