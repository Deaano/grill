import {createContext} from "react";

import {blogData} from '../useContext'

const Context = createContext<blogData || undefined>(undefined);

export default Context;