import "../index.css";
import {navLists} from '../constants'

import { appleImg } from "../utils";
import { searchImg } from "../utils";
import { bagImg } from "../utils";

const navbar = () => {
  return (
    <header className="navbar w-full py-7 sm:px-10 px-5 flex justify-between items-center">
      <nav className="flex w-full screen-max-width ">
        <img src={appleImg} alt="Apple" height={18} width={14} />
        <div className="flex flex-1 justify-around max-md:hidden">
          {navLists.map((item, i) => {
            return <div className="px-5 text-sm cursor-pointer text-[var(--color-gray-DEFAULT)] hover:text-white transition-all" key={i}>{item}</div>;
          })}
        </div>

        <div className="flex items-baseline gap-7 max-md:justify-end max-md:flex-1">
          <img src={searchImg} alt="Search" height={18} width={18}></img>
          <img src={bagImg} alt="Search" height={18} width={18}></img>
        </div>

      </nav>
    </header>
  );
};

export default navbar;
