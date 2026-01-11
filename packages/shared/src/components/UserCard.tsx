const UserCard = ({ username }: { username: string }) => {
    return (
        <div style={{ border: '1px solid black', padding: '10px', width: '200px' }}>
            <div>username: {username}</div>
        </div>
    )
}

export default UserCard