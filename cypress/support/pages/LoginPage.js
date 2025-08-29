class LoginPage {
  // Selector
  usernameField = 'input[name="username"]';
  passwordField = 'input[name="password"]';
  loginButton   = 'button[type="submit"]';
  alertMessage  = '.oxd-alert-content';
  requiredMsg   = '.oxd-input-group__message';
  forgotLink    = 'Forgot your password?';

  // Actions
  visit() {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  }

  fillUsername(username) {
    cy.get(this.usernameField).clear().type(username);
  }

  fillPassword(password) {
    cy.get(this.passwordField).clear().type(password);
  }

  clickLogin() {
    cy.get(this.loginButton).click();
  }

  autofill(username, password) {
    cy.get(this.usernameField).invoke('val', username).trigger('input');
    cy.get(this.passwordField).invoke('val', password).trigger('input');
  }

  clickForgotPassword() {
    cy.contains(this.forgotLink).click();
  }

  // Validations
  shouldSeeDashboard() {
    cy.url().should('include', '/dashboard');
  }

  shouldSeeInvalidCredentials() {
    cy.get(this.alertMessage).should('contain', 'Invalid credentials');
  }

  shouldSeeRequiredMessage() {
    cy.get(this.requiredMsg).should('contain', 'Required');
  }

  shouldSeeResetPasswordPage() {
    cy.url().should('include', '/requestPasswordResetCode');
    cy.get('h6').should('contain', 'Reset Password');
  }
}

export default new LoginPage();
