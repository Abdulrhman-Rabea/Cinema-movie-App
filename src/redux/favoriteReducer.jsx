import { ADD_FAVORITE, REMOVE_FAVORITE } from "./favoriteActions";

const initialState = {
	items: [],
};

// Reducer
export default function favoriteReducer(state = initialState, action) {
	switch (action.type) {
		case ADD_FAVORITE:
			return { ...state, items: [...state.items, action.payload] };
		case REMOVE_FAVORITE:
			return {
				...state,
				items: state.items.filter((m) => m.id !== action.payload),
			};

		default:
			return state;
	}
}
