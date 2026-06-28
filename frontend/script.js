async function fetchActivity() {

    const username = document.getElementById("username").value.trim();
    const result = document.getElementById("result");

    if (username === "") {
        result.innerHTML = "<h3>Please enter a username.</h3>";
        return;
    }

    result.innerHTML = "<h3>Loading...</h3>";

    try {

        const response = await fetch(`http://127.0.0.1:5000/activity/${username}`);

        if (!response.ok) {
            result.innerHTML = "<h3>User Not Found</h3>";
            return;
        }

        const data = await response.json();

        if (data.length === 0) {
            result.innerHTML = "<h3>No Recent Activity Found</h3>";
            return;
        }

        result.innerHTML = "";

        data.slice(0, 10).forEach(event => {

            let message = "";

            switch (event.type) {

                case "PushEvent":
                    message = `Pushed to ${event.repo.name}`;
                    break;

                case "WatchEvent":
                    message = `Starred ${event.repo.name}`;
                    break;

                case "ForkEvent":
                    message = `Forked ${event.repo.name}`;
                    break;

                case "IssuesEvent":
                    message = `${event.payload.action} issue in ${event.repo.name}`;
                    break;

                case "PullRequestEvent":
                    message = `${event.payload.action} pull request in ${event.repo.name}`;
                    break;

                case "CreateEvent":
                    message = `Created ${event.payload.ref_type} in ${event.repo.name}`;
                    break;

                case "DeleteEvent":
                    message = `Deleted ${event.payload.ref_type} in ${event.repo.name}`;
                    break;

                case "ReleaseEvent":
                    message = `Released in ${event.repo.name}`;
                    break;

                default:
                    message = `${event.type} on ${event.repo.name}`;
            }

            result.innerHTML += `
                <div class="card">
                    <h3>${event.type}</h3>
                    <p>${message}</p>
                    <small>${new Date(event.created_at).toLocaleString()}</small>
                </div>
            `;
        });

    } catch (error) {

        console.error(error);

        result.innerHTML = `
            <h3>Unable to connect to backend.</h3>
        `;
    }
}