
import React, { useState, useEffect } from "react";
import useGlobalReducer from "../hooks/useGlobalReducer";
import { Link, useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faXmark } from "@fortawesome/free-solid-svg-icons";

export const Contact = () => {


	const API_URL = "https://playground.4geeks.com/contact";

	const { store, dispatch } = useGlobalReducer();

	const navigate = useNavigate();


	const [name, setName] = useState("");
	const [address, setAddress] = useState("");
	const [phone, setPhone] = useState("");
	const [email, setEmail] = useState("");


  const crearContacto = () => {
		const nuevoContacto = {
			name,
			address,
			phone,
			email
		};

		return fetch(`${API_URL}/agendas/sebastian12/contacts`, {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify(nuevoContacto)
		})
			.then((res) => res.json())
			.then((data) => {
				console.log("Contacto creado:", data);
				dispatch({ type: "add_contact", payload: data });
			})
			.catch(console.error);
	};



	const handleSubmit = (e) => {
		e.preventDefault();
		crearContacto().then(() => {
			setName("");
			setAddress("");
			setPhone("");
			setEmail("");

      navigate("/");
		});
	};


  return (
    <div>
      <form
        onSubmit={handleSubmit}
        className="col-5 container justify-content-center align-items-center bg-body-secondary p-4 border boerder-3 mt-2 rounded-6"
      >
        <div className="mb-3 ">
          <label className="form-label">Nombre y apellido</label>
          <input
            type="text"
            className="form-control"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Juan Pérez"
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Dirección</label>
          <input
            type="text"
            className="form-control"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="Calle Falsa 123"
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Teléfono</label>
          <input
            type="text"
            className="form-control"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="099 123 456"
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Email</label>
          <input
            type="email"
            className="form-control"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="correo@ejemplo.com"
          />
        </div>




        <button className="btn btn-dark me-2" type="submit">
          Guardar contacto
        </button>

        <Link to="/">
          <button className="btn btn-emphasis" type="button">
            Back home
          </button>
        </Link>
      </form>
    </div>
  );

}


