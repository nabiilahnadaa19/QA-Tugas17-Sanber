import LoginPage from '../../support/pages/LoginPage';

describe('OrangeHRM Login Tests (POM)', () => {

  beforeEach(() => {
    LoginPage.visit();
  });

  it('TC01 - Login dengan username dan password valid (Positive)', () => {
    LoginPage.fillUsername('Admin');
    LoginPage.fillPassword('admin123');
    LoginPage.clickLogin();
    LoginPage.shouldSeeDashboard();
  });

  it('TC02 - Login dengan username invalid (Negative)', () => {
    LoginPage.fillUsername('nabiilahnadaa');
    LoginPage.fillPassword('admin123');
    LoginPage.clickLogin();
    LoginPage.shouldSeeInvalidCredentials();
  });

  it('TC03 - Login dengan password invalid (Negative)', () => {
    LoginPage.fillUsername('Admin');
    LoginPage.fillPassword('nabiilah123');
    LoginPage.clickLogin();
    LoginPage.shouldSeeInvalidCredentials();
  });

  it('TC04 - Login dengan mengosongkan field username (Negative)', () => {
    LoginPage.fillPassword('admin123');
    LoginPage.clickLogin();
    LoginPage.shouldSeeRequiredMessage();
  });

  it('TC05 - Login dengan mengosongkan field password (Negative)', () => {
    LoginPage.fillUsername('Admin');
    LoginPage.clickLogin();
    LoginPage.shouldSeeRequiredMessage();
  });

  it('TC06 - Login dengan mengosongkan semua field (Negative)', () => {
    LoginPage.clickLogin();
    LoginPage.shouldSeeRequiredMessage();
  });

  it('TC07 - Login menggunakan autofill (Positive)', () => {
    LoginPage.autofill('Admin', 'admin123');
    LoginPage.clickLogin();
    LoginPage.shouldSeeDashboard();
  });

  it('TC08 - Lupa password (Positive)', () => {
    LoginPage.clickForgotPassword();
    LoginPage.shouldSeeResetPasswordPage();
  });
});
