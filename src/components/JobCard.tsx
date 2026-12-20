type JobcardProps = {
    título: string
    empresa: string
    salario: number
}

function JobCard({título, empresa, salario}: JobcardProps){
    return(
        <article>
            <h2>{título}</h2>
            <p>{empresa}</p>
            <p>Salário: R${salario.toFixed(2)}</p>
        </article>
    )
}

export default JobCard