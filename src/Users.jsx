

const Users = ({ name, family, age, phone, address }) => {
    return (
        <div>
            <h2>User Information</h2>
            <ul>
                <li>
                    <srong>name:</srong>{name}
                </li>

                 <li>
                    <srong>family:</srong>{family}
                </li>
 
                 <li>
                    <srong>age:</srong>{age}
                </li>

                   <li>
                    <srong>phone:</srong>{phone}
                </li>

                <li>
                    <strong>address:</strong>{address}
                 </li>
            </ul> 
        </div>
    );
};

export default Users;