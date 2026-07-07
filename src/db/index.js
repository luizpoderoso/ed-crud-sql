import postgresCrud from "./postgres-crud.js";

const dbType = "postgres";

export default { ...postgresCrud, dbType };
