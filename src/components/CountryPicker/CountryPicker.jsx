import React, { useEffect, useState } from "react";
import { FormControl, Select, MenuItem } from "@mui/material";
import styles from "./CountryPicker.module.css";
import { fetchCountries } from "../../api";

const CountryPicker = ({ handleCountryChange }) => {
  const [selectedCountry, setSelectedCountry] = useState("Global");
  const [fetchedCountries, setFetchedCountries] = useState([]);

  useEffect(() => {
    const fetchAPI = async () => {
      const data = await fetchCountries();
      setFetchedCountries(data);
    };
    fetchAPI();
  }, []);

  return (
    <div className={styles.container}>
      <FormControl className={styles.formControl}>
        <Select
          value={selectedCountry}
          onChange={(e) => {
            setSelectedCountry(e.target.value);
            handleCountryChange?.(e.target.value);
          }}
        >
          <MenuItem value="Global">Global</MenuItem>

          {fetchedCountries.map((country, i) => (
            <MenuItem key={i} value={country}>
              {country}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    </div>
  );
};

export default CountryPicker;
