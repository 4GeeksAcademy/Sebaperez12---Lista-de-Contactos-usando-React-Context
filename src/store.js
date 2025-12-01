export const initialStore = () => {
  return {
    message: null,
    todos: [
      {
        id: 1,
        title: "Make the bed",
        background: null,
      },
      {
        id: 2,
        title: "Do my homework",
        background: null,
      }
    ],
    contacts: []   
  };
};

export default function storeReducer(store, action = {}) {
  switch (action.type) {
    case "set_contacts":
            return {
        ...store,
        contacts: action.payload
      };

    case "add_contact":
            return {
        ...store,
        contacts: [...store.contacts, action.payload]
      };

    default:
          return store;
  }
}

