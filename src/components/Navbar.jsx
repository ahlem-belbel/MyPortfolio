import dayjs from "dayjs";   // external import  --> so that  we can see the full date and time 
import React from "react";
import { navIcons, navLinks } from "#constants";


// const data  could have been here but we prefere to put it in constants folder 
const Navbar = () => {
  return (
    <nav>
      <div>
        <img src="/images/logo.svg" alt="logo" />
        <p className="font-bold">Ahlem's Portfolio</p>

        <ul>
          
            {
              // this is javascript
              navLinks.map(({ id, name }) => {
                return (
                  <li key={id}>
                    <p>{name}</p>
                  </li>
                );
              })
            }
          
        </ul>
      </div>

     <div>
        <ul>
            {navIcons.map(({id,img})=>(
                <li key={id}>
                    <img src={img} className="icon-hover" alt={`icon-${id}`} />
                </li>
            ))}
            </ul>
            
            <time> {dayjs().format("ddd MMM D h:mm A")} </time>   
            </div> 
    </nav>
  );
};

export default Navbar;
