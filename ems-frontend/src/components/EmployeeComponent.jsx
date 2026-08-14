import {useState} from 'react'
import { createEmployee, getEmployeeById, updateEmployee } from '../services/EmployeeService';
import { useNavigate,useParams } from 'react-router-dom';
import { useEffect } from 'react';

const EmployeeComponent = () => {
    
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');

    const { id } = useParams();
    const navigate = useNavigate();

    const [errors, setErrors] = useState({
            firstName: '',
            lastName: '',
            email: ''
    });
    function getEmployee(){
                getEmployeeById(id).then((response) => {
                setFirstName(response.data.firstName);
                setLastName(response.data.lastName);
                setEmail(response.data.email);
            }).catch(error => {
                console.log(error);
            })            
    }
    useEffect(() => {
        getEmployee();
    }, [id]);

    function saveOrUpdateEmployee(e) {
        e.preventDefault();
        if (!validateForm()) {
            return;
        }
        console.log({firstName, lastName, email});

        if (id) {
            // Update employee logic here
            updateEmployee(id, {firstName, lastName, email}).then((response) => {
                console.log(response.data);
                navigate('/employees');
            }).catch(error => {
                console.log(error);
            });
            
        } else {
            createEmployee({firstName, lastName, email}).then((response) => {
                console.log(response.data);
                navigate('/employees');
            }).catch(error => {
                console.log(error);
            });
        }
    }

    function validateForm() {
        let isValid = true;
        const errorCopy = { ...errors };
        if (!firstName.trim()) {
            errorCopy.firstName = 'First name is required';
            isValid = false;
        }
        if (!lastName.trim()) {
            errorCopy.lastName = 'Last name is required';
            isValid = false;
        }
        if (!email.trim()) {
            errorCopy.email = 'Email is required';
            isValid = false;
        }
        setErrors(errorCopy);
        return isValid;
    }

function pageTitle() {
    if (id) {
        return <h2 className='text-center'>Update Employee</h2>
    } else {
        return <h2 className='text-center'>Add Employee</h2>
    }
}
  return (
    <div className='container'>
            <br /><br />

        <div className='card col-md-6 offset-md-3 offset-md-3'>
            {pageTitle()}
            <div className='card-body'>
                <form>
                    <div className='form-group mb-2'>
                        <label className='form-label'>First Name :</label>
                        <input
                            type='text'
                            placeholder='Enter First Name'
                            name='firstName'
                            value={firstName}
                            className={`form-control ${errors.firstName ? 'is-invalid' : ''}`}
                            onChange={(e) => setFirstName(e.target.value)}
                        />
                        {errors.firstName && <div className='invalid-feedback'>{errors.firstName}</div>}
                    </div>
                    <div className='form-group mb-2'>
                        <label className='form-label'>Last Name :</label>
                        <input 
                            type='text'
                            placeholder='Enter Last Name'
                            name='lastName'
                            value={lastName}
                            className={`form-control ${errors.lastName ? 'is-invalid' : ''}`}
                            onChange={(e) => setLastName(e.target.value)}
                        />
                        {errors.lastName && <div className='invalid-feedback'>{errors.lastName}</div>}
                    </div>
                    <div className='form-group mb-2'>
                        <label className='form-label'>Email :</label>
                        <input
                            type='email'
                            placeholder='Enter Email'
                            name='email'
                            value={email}
                            className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                        {errors.email && <div className='invalid-feedback'>{errors.email}</div>}
                    </div>
                    <button className='btn btn-success' type='submit' onClick={saveOrUpdateEmployee}>Submit</button>
                </form>
            </div>
        </div>
    </div>
  )
}

export default EmployeeComponent