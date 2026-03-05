type Props = {
    name: string;
    age: number;
};

function User({ name, age }: Props) {
    return (
        <div>
            <h2>{name}</h2>
            <p>{age}</p>
        </div>
    );
}

export default User;