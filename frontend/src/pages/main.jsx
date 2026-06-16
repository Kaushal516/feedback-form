import { useNavigate } from 'react-router-dom';
function Main() {

    const navigate = useNavigate();

    const handleStudent = () => {
        navigate('/home');
    }

    const handleProfessor = () => {
        navigate('/auth');
    }
    return (
        <>
            <div className='b1'>
                <h2>Are you a student or professor ?</h2>
                <button className='student' onClick={handleStudent}>Student</button>
                <button className='professor' onClick={handleProfessor}>Professor</button>
            </div>
        </>
    )
}

export default Main