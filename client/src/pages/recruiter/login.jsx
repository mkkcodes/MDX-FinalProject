const RLogin = () => {
    return (
        <>
            <h1>Recruiter Login</h1>
            <form>
                <label htmlFor="email">Email</label>
                <input type="email" id="email" name="email" />
                <label htmlFor="password">Password</label>
                <input type="password" id="password" name="password" autoComplete="on" />
                <button type="submit">Login</button>
            </form>
        </>
    );
}

export default RLogin;