import '../style.css';

function UserCard() {
    return (
        <div className="main-card">
            <div className="top-card">
                <div className="text-card">
                    <h2>Name:- Jaya Saud</h2>
                    <h2>Roll No:-13</h2>
                    <h2>Description</h2>
                </div>
                <div className="img-card">
                    <img src="" alt="User" />
                </div>
            </div>
            <div className="bottom-card">
                <h2>Interest</h2>
                <ol>
                    <li> HTML & CSS</li>
                    <li>JavaScript</li>
                    <li>React</li>
                </ol>
            </div>
        </div>
    );
}

export default UserCard;
