import React, { useEffect, useState } from 'react';
import { getPetTypes } from '../../api/petfinder';
import Logo from '../../assets/logo.svg';
import Search from '../search';

// Import NavLink
import  { NavLink } from 'react-router-dom'

const Navigation = () => {
  const [petTypes, setPetTypes] = useState([]);

  useEffect(() => {
    async function getPetTypesData() {
      const { types } = await getPetTypes();
      setPetTypes(types);
    }

    getPetTypesData();
  }, []);
  const isActiveFunc = ({isActive}) => isActive ? 'nav-link nav-link-active': 'nav-link';

  return (
    <nav>
      <div className="nav-header">
        <img src={Logo} alt="Petlover" />
        <Search />
      </div>
      <ul className="nav-links">
        <li key={'all'}>
          {/* These links should be NavLink component and add a special active class name if its an active link */}
          <NavLink
            to="/"
            className={isActiveFunc}
          >
            All Pets
          </NavLink>
        </li>
        {petTypes
          ? petTypes.map((type) => (
              <li key={type.name}>
                {/* These links should be NavLink component and add a special active class name if its an active link */}
                <NavLink
                  to={`/${type._links.self.href.split('/').pop()}`}
                  className={isActiveFunc}
                >
                  {type.name}s
                </NavLink>
              </li>
            ))
          : 'Loading...'}
              
      </ul>
    </nav>
  );
};

export default Navigation;
