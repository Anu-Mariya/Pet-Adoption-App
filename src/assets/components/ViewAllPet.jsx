import React, { useEffect, useState } from "react";
import axios from "axios";
import NavigationBar from "./NavigationBar";

const ViewAllPet = () => {

  const [data, changeData] = useState([]);

  const fetchdata = () => {
    axios
      .get("https://raw.githubusercontent.com/anishpdm/demo-json-api/refs/heads/main/pet.json")
      .then((response) => {
        changeData(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  useEffect(() => {
    fetchdata();
  }, []);

  return (
    <div>

      <NavigationBar />

      <div className="container mt-4">
        <div className="row g-4">

          {data.map((value, index) => (

            <div
              className="col-12 col-sm-6 col-md-6 col-lg-3"
              key={index}
            >
              <div className="card h-100 shadow-sm">

                <img
                  src={value.image}
                  alt={value.petName}
                  className="card-img-top"
                  style={{ height: "220px", objectFit: "cover" }}
                />

                <div className="card-body">

                  <h5 className="card-title">{value.petName}</h5>

                  <p><b>Pet ID:</b> {value.petId}</p>
                  <p><b>Species:</b> {value.species}</p>
                  <p><b>Breed:</b> {value.breed}</p>
                  <p><b>Age:</b> {value.age}</p>
                  <p><b>Gender:</b> {value.gender}</p>
                  <p><b>Vaccinated:</b> {value.vaccinated}</p>
                  <p><b>Adoption Fee:</b> {value.adoptionFee}</p>

                </div>

              </div>
            </div>

          ))}

        </div>
      </div>

    </div>
  );
};

export default ViewAllPet;