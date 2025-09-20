export const initialFilters = {
  status: "all", // open | closed | all
  label: ""      // filter by label text
};

export function filtersReducer(state, action) {
  switch (action.type) {
    case "SET_STATUS":
      return { ...state, status: action.payload };
    case "SET_LABEL":
      return { ...state, label: action.payload };
    default:
      return state;
  }
}
