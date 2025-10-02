Vue.component('header-component', {
    template: `
    
        <header>
            <nav>
                <ul>
                <div class="logo">A.R.I.E.S</div>
                    <li class="nav-header"><a href="/home">Home</a></li>
                    <li class="nav-header"><a href="#categoryDiv">Templates</a></li>
                    <li class="nav-header"><a href="/blogs">Blogs</a></li>
                    <li class="nav-header"><a href="/profile">Profile</a></li>
                    <li class="nav-header">
                        <form class="form-inline my-2 my-lg-0" action="search">
                            <input class="searchBar" type="text" placeholder="Search" aria-label="Search" id="searchBar">
                        </form>
                        <div class="resultBox" id="resultBox">
                       
                        </div>
                    </li>
                    <li class="nav-header loginlogout" style="margin-top:-0.5%;display:flex;justify-content:space-around;"><div id="login"><a href="/loginform"><button class="btn btn-light">Login</button></a> <a href="/signupform"><button class="btn btn-primary">SignUp</button></a></div><div id="logout"><a href="/logout"><button class="btn btn-primary">Log Out</button></a></div></li>
                    
                </ul>
            </nav>
        </header>
        
    `
});

