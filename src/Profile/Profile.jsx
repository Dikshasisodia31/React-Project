import React from "react";
import myimg from '../assets/MEIMG.jpg';

function Profile() {
    return (
        <div className="Profile-cont">
            <nav className="Nav">
                <h3 className="act-head">Account Settings</h3>
                </nav>
            <div className="info">
                <img className="image" src={myimg} />
                <div>
                <h3>Diksha Sisodia</h3>
                <p className="email">abc@gmail.com</p>
                </div>
            </div>
            <div className="para">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Ullam, animi et. Dolor voluptatem quod sint fugit qui ea aut est cum quibusdam asperiores laboriosam, mollitia consequuntur esse.
            </div>
        </div>
    );
}

export default Profile;