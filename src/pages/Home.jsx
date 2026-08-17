import profilePic from "../assets/int.jpg";

function Home() {
    return (
        <main>

            <section className="home-section">

                <div className="home-content">

                    <img
                        src={profilePic}
                        alt="Portrait of Rayna"
                        className="profile-picture"
                    />
                    <p className="hello-text">HELLO, I'M</p>

                    <h1>
                        Rayna <span>Verma</span>
                    </h1>

                    <p>
                        Computer Science student and aspiring
                        full-stack developer.
                    </p>

                    <div className="home-buttons">

                        <button>
                            View My Work
                        </button>

                        <button>
                            Contact Me
                        </button>

                    </div>

                </div>

            </section>

        </main>
    );
}

export default Home;