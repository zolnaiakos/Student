import { useState } from 'react';
export default function Student() {
    const [rollNo, setRollNo] = useState('');
    const [studentName, setStudentName] = useState('');
    const [lastName, setLastName] = useState('');
    const [fatherName, setFatherName] = useState('');
    const [birthDate, setBirthDate] = useState('');
    const [birthMonth, setBirthMonth] = useState('');
    const [birthYear, setBirthYear] = useState('');
    const [mobileNo, setMobileNo] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [gender, setGender] = useState('');
    const [department, setDepartment] = useState([]);
    const [course, setCourse] = useState('');
    const [studentPhoto, setStudentPhoto] = useState(null);
    const [city, setCity] = useState('');
    const [address, setAddress] = useState('');
    const handleDepartmentChange = (value) => {
        setDepartment((prev) => {
            if (prev.includes(value)) {
                return prev.filter((item) => item !== value);
            }

            return [...prev, value];
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Roll No:', rollNo);
        console.log('Student Name:', studentName, lastName);
        console.log('Father Name:', fatherName);
        console.log('Birth Date:', birthDate, birthMonth, birthYear);
        console.log('Mobile No:', mobileNo);
        console.log('Email:', email);
        console.log('Password:', password);
        console.log('Gender:', gender);
        console.log('Department:', department);
        console.log('Course:', course);
        console.log('Student Photo:', studentPhoto);
        console.log('City:', city);
        console.log('Address:', address);
    };

    return (
        <div className="form-container">
            <h1>Student Registration Form</h1>
            <form onSubmit={handleSubmit} encType="multipart/form-data">
                <div className="form-row">
                    <div className="label-col">Roll no. :</div>
                    <div className="input-col">
                        <input
                            type="text"
                            name="roll_no"
                            value={rollNo}
                            onChange={(e) => setRollNo(e.target.value)}
                        />
                    </div>
                </div>

                <div className="form-row">
                    <div className="label-col">Student name :</div>
                    <div className="input-col">
                        <input
                            type="text"
                            placeholder="First Name"
                            value={studentName}
                            onChange={(e) => setStudentName(e.target.value)}/>
                        <span className="separator">-</span>
                        <input
                            type="text"
                            placeholder="Last Name"
                            value={lastName}
                            onChange={(e) => setLastName(e.target.value)}/>
                    </div>
                </div>

                <div className="form-row">
                    <div className="label-col">Father's name :</div>
                    <div className="input-col">
                        <input
                            type="text"
                            value={fatherName}
                            onChange={(e) => setFatherName(e.target.value)}
                        />
                    </div>
                </div>

                <div className="form-row">
                    <div className="label-col">Date of birth :</div>
                    <div className="input-col">
                        <input
                            type="text"
                            className="input-small"
                            placeholder="Day"
                            value={birthDate}
                            onChange={(e) => setBirthDate(e.target.value)}
                        />
                        <span className="separator">-</span>
                        <input
                            type="text"
                            className="input-medium"
                            placeholder="Month"
                            value={birthMonth}
                            onChange={(e) => setBirthMonth(e.target.value)}
                        />
                        <span className="separator">-</span>
                        <input
                            type="text"
                            className="input-medium"
                            placeholder="Year"
                            value={birthYear}
                            onChange={(e) => setBirthYear(e.target.value)}
                        />
                        <span className="hint-text">(DD-MM-YYYY)</span>
                    </div>
                </div>

                <div className="form-row">
                    <div className="label-col">Mobile no. :</div>
                    <div className="input-col">
                        <input
                            type="text"
                            value="+91"
                            readOnly
                            style={{ textAlign: 'center' }}
                        />
                        <span className="separator">-</span>
                        <input
                            type="text"
                            value={mobileNo}
                            onChange={(e) => setMobileNo(e.target.value)}
                        />
                    </div>
                </div>

                <div className="form-row">
                    <div className="label-col">Email id :</div>
                    <div className="input-col">
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>
                </div>

                <div className="form-row">
                    <div className="label-col">Password :</div>
                    <div className="input-col">
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>
                </div>

                <div className="form-row">
                    <div className="label-col">Gender :</div>
                    <div className="input-col radio-group">
                        <label className="inline-label">
                            <input
                                type="radio"
                                name="gender"
                                value="male"
                                checked={gender === 'male'}
                                onChange={(e) => setGender(e.target.value)}
                            />
                            Male
                        </label>

                        <label className="inline-label">
                            <input
                                type="radio"
                                name="gender"
                                value="female"
                                checked={gender === 'female'}
                                onChange={(e) => setGender(e.target.value)}
                            />
                            Female
                        </label>
                    </div>
                </div>

                <div className="form-row">
                    <div className="label-col">Department :</div>
                    <div className="input-col checkbox-group">
                        {['cse', 'it', 'ece', 'civil', 'mech'].map((dept) => (
                            <label className="inline-label" key={dept}>
                                <input
                                    type="checkbox"
                                    value={dept}
                                    checked={department.includes(dept)}
                                    onChange={(e) => handleDepartmentChange(e.target.value)}
                                />
                                {dept.toUpperCase()}
                            </label>
                        ))}
                    </div>
                </div>

                <div className="form-row">
                    <div className="label-col">Course :</div>
                    <div className="input-col">
                        <select
                            value={course}
                            onChange={(e) => setCourse(e.target.value)}
                        >
                            <option value="">Select Current Course</option>
                            <option value="btech">B.Tech</option>
                            <option value="mtech">M.Tech</option>
                            <option value="bsc">B.Sc</option>
                            <option value="msc">M.Sc</option>
                        </select>
                    </div>
                </div>

                <div className="form-row">
                    <div className="label-col">Student photo :</div>
                    <div className="input-col">
                        <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => setStudentPhoto(e.target.files[0])}
                        />
                    </div>
                </div>

                <div className="form-row">
                    <div className="label-col">City :</div>
                    <div className="input-col">
                        <input
                            type="text"
                            value={city}
                            onChange={(e) => setCity(e.target.value)}
                        />
                    </div>
                </div>

                <div className="form-row">
                    <div
                        className="label-col"
                        style={{ alignSelf: 'flex-start', paddingTop: '5px' }}
                    >
                        Address :
                    </div>
                    <div className="input-col">
                        <textarea
                            value={address}
                            onChange={(e) => setAddress(e.target.value)}
                        />
                    </div>
                </div>

                <div className="button-row">
                    <input type="submit" value="Register" />
                </div>

            </form>
        </div>
    );
}
