import React from 'react'
import NavigationBar from './NavigationBar'

const AddPet = () => {
  return (
    <div>

      <NavigationBar />

      <div className="container mt-4">
        <div className="row justify-content-center">
          <div className="col-12 col-md-10 col-lg-8">

            <div className="card shadow p-4">
              <h3 className="text-center mb-4">Add Pet</h3>

              <div className="row g-5">

                <div className="col-md-6">
                  <label className="form-label">Pet ID</label>
                  <input type="text" className="form-control" />
                </div>

                <div className="col-md-6">
                  <label className="form-label">Pet Name</label>
                  <input type="text" className="form-control" />
                </div>

                <div className="col-md-6">
                  <label className="form-label">Species</label>
                  <select className="form-select">
                    <option>Select Species</option>
                    <option>Dog</option>
                    <option>Cat</option>
                    <option>Rabbit</option>
                    <option>Bird</option>
                    <option>Fish</option>
                    <option>Other</option>
                  </select>
                </div>

                <div className="col-md-6">
                  <label className="form-label">Breed</label>
                  <input type="text" className="form-control" />
                </div>

                <div className="col-md-6">
                  <label className="form-label">Age</label>
                  <input type="number" className="form-control" />
                </div>

                <div className="col-md-6">
                  <label className="form-label">Gender</label>
                  <select className="form-select">
                    <option>Select Gender</option>
                    <option>Male</option>
                    <option>Female</option>
                  </select>
                </div>

                <div className="col-md-6">
                  <label className="form-label">Vaccinated</label>
                  <select className="form-select">
                    <option>Select</option>
                    <option>Yes</option>
                    <option>No</option>
                  </select>
                </div>

                <div className="col-md-6">
                  <label className="form-label">Adoption Fee</label>
                  <input type="number" className="form-control" />
                </div>

                <div className="col-12">
                  <label className="form-label">Image URL</label>
                  <input type="text" className="form-control" />
                </div>

                <div className="col-12">
                  <label className="form-label">Description</label>
                  <textarea className="form-control" rows={4}></textarea>
                </div>

                <div className="col-12 text-center">
                  <button className="btn btn-primary px-5">
                    ADD
                  </button>
                </div>

              </div>

            </div>

          </div>
        </div>
      </div>

    </div>
  )
}

export default AddPet