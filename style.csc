
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html {
  scroll-behavior: smooth;
}

body {
  font-family: Arial, sans-serif;
  background: #f7f8fc;
  color: #253047;
  line-height: 1.6;
}

header {
  background: #172b4d;
  color: white;
  padding: 22px 7%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
}

.logo {
  font-size: 25px;
  font-weight: bold;
  letter-spacing: 1px;
}

header span {
  color: #9fd5c4;
}

nav a {
  color: white;
  text-decoration: none;
  margin-left: 20px;
  font-size: 14px;
}

.hero {
  background: #e8f2f0;
  padding: 85px 7%;
  text-align: center;
}

.hero h1 {
  font-size: clamp(34px, 6vw, 54px);
  color: #172b4d;
  max-width: 850px;
  margin: 0 auto 20px;
  line-height: 1.15;
}

.hero p {
  max-width: 680px;
  margin: 0 auto 28px;
  font-size: 18px;
  color: #526176;
}

.button {
  display: inline-block;
  background: #247b69;
  color: white;
  padding: 14px 25px;
  border-radius: 7px;
  text-decoration: none;
  font-weight: bold;
}

.button:hover {
  background: #195e50;
}

section {
  padding: 65px 7%;
}

.section-title {
  text-align: center;
  color: #172b4d;
  font-size: 32px;
  margin-bottom: 15px;
}

.section-intro {
  text-align: center;
  max-width: 700px;
  margin: 0 auto 35px;
  color: #647084;
}

.features {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
  gap: 22px;
  max-width: 1150px;
  margin: auto;
}

.feature {
  background: white;
  padding: 25px;
  border-radius: 12px;
  box-shadow: 0 3px 14px rgba(0,0,0,0.05);
}

.feature h3 {
  color: #247b69;
  margin-bottom: 10px;
}

.feature p {
  color: #647084;
  font-size: 15px;
}

.mission {
  background: #172b4d;
  color: white;
  text-align: center;
}

.mission h2 {
  font-size: 30px;
  margin-bottom: 15px;
}

.mission p {
  max-width: 750px;
  margin: auto;
  color: #dce6f2;
}

.notice {
  text-align: center;
  font-size: 13px;
  color: #647084;
  padding: 25px 7%;
}

footer {
  background: #101f38;
  color: #dce6f2;
  text-align: center;
  padding: 25px;
  font-size: 14px;
}

@media (max-width: 600px) {
  header {
    justify-content: center;
    text-align: center;
  }

  nav a {
    margin: 0 8px;
  }

  .hero {
    padding: 60px 6%;
  }
}
