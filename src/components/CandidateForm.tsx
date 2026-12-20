import React, { useState } from "react";
import { validarNome, validarEmail } from "../utils/validations";
function CandidateForm(){
    const [nome, setNome]=useState('')
    const [email, setEmail]=useState('')
    const [vaga, setVaga]=useState('')
    const [mensagem, setMensagem]=useState('')

    function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault()

        if(!validarNome(nome) || !validarEmail(email)){
            setMensagem('Verifique o nome e o e-mail informados')
            return
        }
        setMensagem('Validação concluída! Cadastro pronto para ser enviado.')
    }

    return(
        <section>
            <h2>Cadastro do Candidato</h2>

            <form onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="nome">Nome:</label>
                    <input
                    id="nome"
                    type="text"
                    value={nome}
                    onChange={(event) => setNome(event.target.value)}
                    />
                </div>

                <div>
                    <label htmlFor="email">Email:</label>
                    <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    />
                </div>

                <div>
                    <label htmlFor="vaga">Vaga de interesse:</label>
                    <input
                    id="vaga"
                    type="text"
                    value={vaga}
                    onChange={(event) => setVaga(event.target.value)}
                    />
                </div>



                <button type="submit">Cadastrar</button>
            </form>

            {mensagem && <p>{mensagem}</p>}
        </section>
    )
}

export default CandidateForm