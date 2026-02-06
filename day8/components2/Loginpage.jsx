import React from 'react'
import './All.css'

const Loginpage = () => {
  return (
    <div>
      <form action="">
        <h1>Login</h1>
        <div>
            <input type="text" placeholder='Username'required />
        </div>
        <div><input type="Password" required/>
        </div>

        <div>
            <label> <input type="checkbox" > remember me</input>
             </label>
             <a href=""> Forget Password</a>
        </div>
           
        <button type='submit' class="btn" > Login</button>

        <div class='register-link'>
          <p>don`t have account  </p>
        </div>
      </form>
    </div>
  )
}

export default Loginpage
