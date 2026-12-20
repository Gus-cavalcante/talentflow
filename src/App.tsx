import './App.css'
import Header from './components/Header'
import JobCard from './components/JobCard'
import CandidateForm from './components/CandidateForm'


function App(){
  return(
    <main>
      <Header />


      <JobCard
      título='Desenvolvedor Frontend'
      empresa='Empresa A'
      salario={4500.50}
      />

      <CandidateForm />
    </main>
  )
}

export default App



