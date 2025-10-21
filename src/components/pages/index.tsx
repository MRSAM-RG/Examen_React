import Contador from "../ui/Contador";

const Home = () => {
    return (
        <>
            <div className="card">
                <p className="mb-2 text-black">Contador</p>
                <Contador initial={0} />
            </div>
        </>
    );
};

export default Home;