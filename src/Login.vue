<template>
    <div>
        <h1> Login </h1>
       <form> 
        <label for ="password"> Password : </label>
        <input type = "password" name= "password" />

        <br /><br />

        <button>Login</button>


       </form>
    </div>
</template>

<script> 


export default { 
    data () {
        return {
          email: "",
          password: ""
        }
    }
    
}

</script>
