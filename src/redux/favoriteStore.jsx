import { createStore, combineReducers } from "redux";
import favoriteReducer from "./favoriteReducer";

const rootReducer = combineReducers({
	favorites: favoriteReducer,
});

const store = createStore(rootReducer);

export default store;
