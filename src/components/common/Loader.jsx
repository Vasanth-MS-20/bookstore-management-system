import './loader.css'

const Loader = () => {
  return (
    <div className='d-flex justify-content-center align-items-center' id='loader-container'>
        <div className="spinner">
            <div></div>
            <div></div>
            <div></div>
            <div></div>
            <div></div>
        </div>
    </div>
  )
}

export default Loader
