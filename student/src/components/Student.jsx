import {useState} from 'react';
export default function Student(){
    const [rollNo, setRollNo] = useState('');
    const [studentName, setStudentName] = useState('');
    const [fatherName, setFatherName] = useState('');
    const [birthDate, setBirthDate] = useState('');
    const [mobileNo, setMobileNo] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [gender, setGender] = useState('');
    const [department, setDepartment] = useState('');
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
        console.log('Student Name:', studentName);
        console.log('Father Name:', fatherName);
        console.log('Birth Date:', birthDate);
        console.log('Mobile No:', mobileNo);
        console.log('Email:', email);
        console.log('Password:', password);
        console.log('Gender:', gender);
        console.log('Department:', department);
        console.log('Course:', course);
        console.log('Student Photo:', studentPhoto);
        console.log('City:', city);
        console.log('Address:', address);
    }

    return(
        <div class="form-container">
        <h1>Student Registration Form</h1>

        <form action="#" method="post" enctype="multipart/form-data" onSubmit={handleSubmit}>

            <div class="form-row">
                <div class="label-col">Roll no. :</div>
                <div class="input-col">
                    <input type="text" name="roll_no" value={rollNo} onChange={(e) => setRollNo(e.target.value)} />
                </div>
            </div>

            <div class="form-row">
                <div class="label-col">Student name :</div>
                <div class="input-col">
                    <input type="text" name="first_name" class="input-name" placeholder="First Name" value={studentName} onChange={(e) => setStudentName(e.target.value)} />
                    <span class="separator">-</span>
                    <input type="text" name="last_name" class="input-name" placeholder="Last Name" value={lastName} onChange={(e) => setLastName(e.target.value)} />
                </div>
            </div>

            <div class="form-row">
                <div class="label-col">Father's name :</div>
                <div class="input-col">
                    <input type="text" name="father_name" value={fatherName} onChange={(e) => setFatherName(e.target.value)} />
                </div>
            </div>

            <div class="form-row">
                <div class="label-col">Date of birth :</div>
                <div class="input-col">
                    <input type="text" name="dob_day" class="input-small" placeholder="Day" value={birthDate} onChange={(e) => setBirthDate(e.target.value)} />
                    <span class="separator">-</span>
                    <input type="text" name="dob_month" class="input-medium" placeholder="Month" value={birthMonth} onChange={(e) => setBirthMonth(e.target.value)} />
                    <span class="separator">-</span>
                    <input type="text" name="dob_year" class="input-medium" placeholder="Year" value={birthYear} onChange={(e) => setBirthYear(e.target.value)} />
                    <span class="hint-text">(DD-MM-YYYY)</span>
                </div>
            </div>

            <div class="form-row">
                <div class="label-col">Mobile no. :</div>
                <div class="input-col">
                    <input type="text" name="country_code" class="input-small" value="+91" style="text-align: center;" />
                    <span class="separator">-</span>
                    <input type="text" name="mobile_no" value={mobileNo} onChange={(e) => setMobileNo(e.target.value)} />
                </div>
            </div>

            <div class="form-row">
                <div class="label-col">Email id :</div>
                <div class="input-col">
                    <input type="email" name="email" value={email} onChange={(e) => setEmail(e.target.value)} />
                </div>
            </div>

            <div class="form-row">
                <div class="label-col">Password :</div>
                <div class="input-col">
                    <input type="password" name="password" value={password} onChange={(e) => setPassword(e.target.value)} />
                </div>
            </div>

            <div class="form-row">
                <div class="label-col">Gender :</div>
                <div class="input-col radio-group">
                    <label class="inline-label"><input type="radio" name="gender" value="male" checked={gender === 'male'} onChange={(e) => setGender(e.target.value)} /> Male</label>
                    <label class="inline-label"><input type="radio" name="gender" value="female" checked={gender === 'female'} onChange={(e) => setGender(e.target.value)} /> Female</label>
                </div>
            </div>

            <div class="form-row">
                <div class="label-col">Department :</div>
                <div class="input-col checkbox-group">
                    <label class="inline-label"><input type="checkbox" name="dept" value="cse" checked={department.includes('cse')} onChange={(e) => handleDepartmentChange(e.target.value)} /> CSE</label>
                    <label class="inline-label"><input type="checkbox" name="dept" value="it" checked={department.includes('it')} onChange={(e) => handleDepartmentChange(e.target.value)} /> IT</label>
                    <label class="inline-label"><input type="checkbox" name="dept" value="ece" checked={department.includes('ece')} onChange={(e) => handleDepartmentChange(e.target.value)} /> ECE</label>
                    <label class="inline-label"><input type="checkbox" name="dept" value="civil" checked={department.includes('civil')} onChange={(e) => handleDepartmentChange(e.target.value)} /> Civil</label>
                    <label class="inline-label"><input type="checkbox" name="dept" value="mech" checked={department.includes('mech')} onChange={(e) => handleDepartmentChange(e.target.value)} /> Mech</label>
                </div>
            </div>

            <div class="form-row">
                <div class="label-col">Course :</div>
                <div class="input-col">
                    <select name="course" value={course} onChange={(e) => setCourse(e.target.value)}>
                        <option value="">----------------------- Select Current Course's -----------------------
                        </option>
                        <option value="btech">B.Tech</option>
                        <option value="mtech">M.Tech</option>
                        <option value="bsc">B.Sc</option>
                        <option value="msc">M.Sc</option>
                    </select>
                </div>
            </div>

            <div class="form-row">
                <div class="label-col">Student photo :</div>
                <div class="input-col">
                    <input type="file" name="student_photo" accept="image/*" value={studentPhoto} onChange={(e) => setStudentPhoto(e.target.files[0])} />
                </div>
            </div>

            <div class="form-row">
                <div class="label-col">City :</div>
                <div class="input-col">
                    <input type="text" name="city" value={city} onChange={(e) => setCity(e.target.value)} />
                </div>
            </div>

            <div class="form-row">
                <div class="label-col" style="align-self: flex-start; padding-top: 5px;">Address :</div>
                <div class="input-col">
                    <textarea name="address" value={address} onChange={(e) => setAddress(e.target.value)}></textarea>
                </div>
            </div>

            <div class="button-row">
                <input type="submit" value="Register" />
            </div>

        </form>
    </div>
    )
}