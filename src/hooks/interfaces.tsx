export interface Name {
    common: string
}
export interface RequestError{
    Response: string,
    Error: string
}
export interface Currency {
  name: string;
  symbol: string;
}
export interface Language{
    name: string
}
export interface CountryInfo{
    name: Name
    cca2: string
    currencies: {
        [key: string] : Currency
    }
    capital: string[]
    region: string
    languages: {
        [key: string] : string
    }
    area: number
    population: number
    timezones: string[]
}