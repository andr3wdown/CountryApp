import axios from 'axios'
import type { CountryInfo } from './interfaces'

export const countryInfo = async(): Promise<CountryInfo[]> => {

    const url = 'https://restcountries.com/v3.1/all?fields=name,language,capital,region,population,area,timezones,currencies,cca2,'
    let result : CountryInfo[] = []
    try {
        const response = await axios.get(url);
        result = response.data;
        console.log(result);
        return result;

    } catch (error) {
        console.error('Error fetching the country data:', error);
        throw error;
    }
}