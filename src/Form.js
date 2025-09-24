export default function Form(){
    return(
    <div className='form-container'>
        <div className='contact'>
        <h2>Get in touch: </h2>
        <form>
          <label htmlFor="Name:">Name: </label><br></br>
          <input type='text'></input><br></br>
          <label htmlFor="Message">Message: </label><br></br>
          <textarea id="message"></textarea>
          <button type="submit">Submit</button>
        </form>
        </div>
    </div>
    )
}