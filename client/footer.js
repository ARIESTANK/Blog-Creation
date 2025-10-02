Vue.component('footer-component', {
    template: `
      <footer>
        <div class="detail">
          <div class="icons">
            <!-- Google Icon -->
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-google" viewBox="0 0 16 16">
              <path d="M15.545 6.558a9.4 9.4 0 0 1 .139 1.626c0 2.434-.87 4.492-2.384 5.885h.002C11.978 15.292 10.158 16 8 16A8 8 0 1 1 8 0a7.7 7.7 0 0 1 5.352 2.082l-2.284 2.284A4.35 4.35 0 0 0 8 3.166c-2.087 0-3.86 1.408-4.492 3.304a4.8 4.8 0 0 0 0 3.063h.003c.635 1.893 2.405 3.301 4.492 3.301 1.078 0 2.004-.276 2.722-.764h-.003a3.7 3.7 0 0 0 1.599-2.431H8v-3.08z"/>
            </svg>
            
            <!-- Twitter Icon -->
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-twitter-x" viewBox="0 0 16 16">
              <path d="M12.6.75h2.454l-5.36 6.142L16 15.25h-4.937l-3.867-5.07-4.425 5.07H.316l5.733-6.57L0 .75h5.063l3.495 4.633L12.601.75Zm-.86 13.028h1.36L4.323 2.145H2.865z"/>
            </svg>
            
            <!-- Facebook Icon -->
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-facebook" viewBox="0 0 16 16">
              <path d="M16 8.049c0-4.446-3.582-8.05-8-8.05C3.58 0-.002 3.603-.002 8.05c0 4.017 2.926 7.347 6.75 7.951v-5.625h-2.03V8.05H6.75V6.275c0-2.017 1.195-3.131 3.022-3.131.876 0 1.791.157 1.791.157v1.98h-1.009c-.993 0-1.303.621-1.303 1.258v1.51h2.218l-.354 2.326H9.25V16c3.824-.604 6.75-3.934 6.75-7.951"/>
            </svg>
            
            <!-- YouTube Icon -->
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-youtube" viewBox="0 0 16 16">
              <path d="M8.051 1.999h.089c.822.003 4.987.033 6.11.335a2.01 2.01 0 0 1 1.415 1.42c.101.38.172.883.22 1.402l.01.104.022.26.008.104c.065.914.073 1.77.074 1.957v.075c-.001.194-.01 1.108-.082 2.06l-.008.105-.009.104c-.05.572-.124 1.14-.235 1.558a2.01 2.01 0 0 1-1.415 1.42c-1.16.312-5.569.334-6.18.335h-.142c-.309 0-1.587-.006-2.927-.052l-.17-.006-.087-.004-.171-.007-.171-.007c-1.11-.049-2.167-.128-2.654-.26a2.01 2.01 0 0 1-1.415-1.419c-.111-.417-.185-.986-.235-1.558L.09 9.82l-.008-.104A31 31 0 0 1 0 7.68v-.123c.002-.215.01-.958.064-1.778l.007-.103.003-.052.008-.104.022-.26.01-.104c.048-.519.119-1.023.22-1.402a2.01 2.01 0 0 1 1.415-1.42c.487-.13 1.544-.21 2.654-.26l.17-.007.172-.006.086-.003.171-.007A100 100 0 0 1 7.858 2zM6.4 5.209v4.818l4.157-2.408z"/>
            </svg>
          </div>
          <div class="text">
            <ul>
              <li><a href="#">Home</a></li>
              <li><a href="#">Templates</a></li>
              <li><a href="#">Blogs</a></li>
              <li><a href="#">Products</a></li>
            </ul>
          </div>
        </div>
        <div class="foot">
          <p3>Copyright© 2024 ARIES. All Rights Reserved.</p3>
          <p4>User Terms & Conditions | Privacy Policy</p4>
        </div>
      </footer>
    `,
    mounted() {
      // This code will run as soon as the component is mounted.
      console.log("Script is running");
  
      const urlPara = new URLSearchParams(window.location.search);
      const loginElement = document.getElementById('login');
      const logoutElement = document.getElementById('logout');
    //   console.log(urlPara.get('userid'));
  
      if (urlPara.get('value')||urlPara.get('userid')) {
        console.log(urlPara.get('value'));
        if (loginElement) loginElement.style.display = "none";
        if (logoutElement) logoutElement.style.display = "block";
      } else {
        console.log("No value parameter found");
        if (loginElement) loginElement.style.display = "block";
        if (logoutElement) logoutElement.style.display = "none";
      }

      document.getElementById('searchBar').addEventListener("keyup",()=>{
        document.getElementById('resultBox').innerHTML="";
        
        let search = document.getElementById('searchBar').value;
        console.log(search);
        if(search==""){
            return
        }else{
          fetch('/api/blogsAndUsers').then(res=>res.json()).then(datas=>{
            if(datas){
              console.log(datas);
              // let i=0;
              datas[0].forEach(element => {
                // console.log(element.blogTitle);
                let checking=element.blogTitle.toLowerCase().includes(search.toLowerCase());
                // console.log(Boolean(checking));
                if(checking){
                  document.getElementById('resultBox').innerHTML+=`<a href="/blogDetail?value=${element.blogID}&userid=${urlPara.get('value')}"><div class="d-flex justify-content-between results"><h6>${element.blogTitle}</h6><h6>Blogs</h6></div></a>`
                }   
                 
                  //  i++;  
              });
              datas[1].forEach(element => {
                // console.log(element.userName);
                let checking=element.userName.toLowerCase().includes(search.toLowerCase());
                // console.log(Boolean(checking));
                if(checking){
                  document.getElementById('resultBox').innerHTML+=`<a href="/profile?userid=${element.userID}"><div class="d-flex justify-content-between results"><h6>${element.userName}</h6><h6>Blogger</h6></div></a>`
                }   
                 
                  //  i++;  
              });
            }else{
              console.log('no data');
            }
          })
        }
      
    
    
  });
}
});
  