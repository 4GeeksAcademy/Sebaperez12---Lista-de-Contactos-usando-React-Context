
import React, { useState, useEffect } from "react";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faXmark  } from "@fortawesome/free-solid-svg-icons";
import { faPenToSquare, faLocationDot } from "@fortawesome/free-solid-svg-icons";
import { faEnvelope, faPhone } from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";





export const Inicio = () => {
  const API_URL = "https://playground.4geeks.com/contact";
  const { store, dispatch } = useGlobalReducer();


  useEffect(() => {
    traerContactos();
  }, []);

  const traerContactos = () => {
    fetch(`${API_URL}/agendas/sebastian12/contacts`)
      .then((res) => res.json())
      .then((data) => {
        dispatch({ type: "set_contacts", payload: data.contacts || [] });
      })
      .catch(console.error);
  };

  const deleteTarea = (id) => {
    fetch(`${API_URL}/agendas/sebastian12/contacts/${id}`, {
      method: "DELETE",
    })
      .then((response) => {
        if (!response.ok) throw new Error("Error al borrar");
      })
      .then(() => traerContactos())
      .catch((error) => console.log(error));
  };





  return (
    <div className="col-6 container justify-content-center align-items-center bg-body-secondary p-4 border boerder-1 mt-2 rounded-3">
      <div className="">
        <h2 className="fst-italic">Lista de contactos</h2>

        <Link to="/contact">
          <button className=" btn btn-dark m-3">Add new contact</button>
        </Link>
      </div>

      {store.contacts && store.contacts.length > 0 ? (
        store.contacts.map((contact, index) => (
          <div
            className="card bg-light rounded m-2"
            style={{ maxWidth: "100%" }}
            key={contact.id || index}
          >
            <div className="row g-0">

              <div className="col-md-4">
                <img
                  src="https://picsum.photos/200"
                  className="img-fluid rounded-start"
                  alt="avatar"
                />
              </div>

              <div className="col-md-8" style={{ maxWidth: "50%" }}>
                <div className="card-body">


                  <h5 className="card-title">{contact.name}</h5>

                  <div className="card-text mt-2 d-flex flex-column">
                    <p>
                       <FontAwesomeIcon className="pt-2 me-2 mt-1 " icon={ faLocationDot} style={{ color: "grey" }}  />
                      Dirección: <span>{contact.address}</span>
                    </p>
                    <p>
                       <FontAwesomeIcon className="pt-2 me-2 mt-1 " icon={faPhone} style={{ color: "grey" }}  />
                      Teléfono: <span>{contact.phone}</span>
                    </p>
                    <p>
                      <FontAwesomeIcon className="pt-2 me-2 mt-1 " icon={faEnvelope} style={{ color: "grey" }}  />
                      Email: <span>{contact.email}</span>
                    </p>
                  </div>

                </div>

              </div>
              <div id="cruzOpacity" className="d-flex justify-content-end m-3 " role="button" style={{ maxWidth: "20px" }} >
                <FontAwesomeIcon className="pt-2 me-2 mt-1 " icon={faXmark} style={{ color: "dark" }} onClick={() => deleteTarea(contact.id)} />
              </div >
              
              <Link to={`/edit/${contact.id}`} id="cruzOpacity" className="d-flex justify-content-end m-3 " role="button" style={{ maxWidth: "20px" }}>
                <FontAwesomeIcon className="pt-2 me-2 mt-1" icon={faPenToSquare} style={{ cursor: "pointer", color: 'orange' }}></FontAwesomeIcon>
              </Link>

            </div>
          </div>
        ))
      ) : (
        <p className="col-8 container text-center justify-content-center align-items-center bg-body-secondary p-4 border border-3 mt-2 rounded-3">No hay contactos todavía. Creá uno con "Add new contact".</p>
      )}
    </div>
  );
};