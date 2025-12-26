import axios from "axios";

const url = "https://disease.sh/v3/covid-19";
export const fetchData = async (country) => {
  let changeableUrl = `${url}/all`;

  if (country) {
    changeableUrl = `${url}/countries/${country}`;
  }

  try {
    const { data } = await axios.get(changeableUrl);

    return {
      confirmed: data.cases,
      recovered: data.recovered,
      deaths: data.deaths,
      lastUpdate: data.updated,
    };
  } catch (error) {
    console.error("Error fetching data:", error);
    return {};
  }
};

export const fetchDailyData = async () => {
  try {
    const { data } = await axios.get(
      "https://disease.sh/v3/covid-19/historical/all?lastdays=all"
    );

    const modifiedData = Object.keys(data.cases).map((date) => ({
      confirmed: data.cases[date],
      deaths: data.deaths[date],
      date: date,
    }));

    return modifiedData;
  } catch (error) {
    console.error("Error fetching daily data:", error);
  }
};
export const fetchCountries = async () => {
  try {
    const { data } = await axios.get(`${url}/countries`);
    return data.map((country) => country.country);
  } catch (error) {
    console.error(error);
    return [];
  }
};
