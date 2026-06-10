import { defineStore } from "pinia"
import { computed, ref } from "vue"
import Api from "@/services/api.services.js"

export const useAuthStore = defineStore("auth", () => {
  const savedUser = localStorage.getItem("user")
  const savedToken = localStorage.getItem("token")

  const user = ref(savedUser ? JSON.parse(savedUser) : null)
  const token = ref(savedToken || null)

  const isAuthenticated = computed(function () {
    return user.value != null
  })

  const role = computed(function () {
    if (user.value != null) {
      return user.value.role
    }
    return null
  })

  async function loginUser(email, password) {
    if (email.trim() === "" || password.trim() === "") {
      throw new Error("Gelieve e-mail en wachtwoord in te vullen")
    }

    try {
      const response = await Api.loginUser(email.trim().toLowerCase(), password);

      const loggedInUser = response.user;

      const jwtToken = response.token;

      let mappedRole = null;

      if (loggedInUser.roleId === 1) {
        mappedRole = 'admin';
      } else if (loggedInUser.roleId === 2) {
        mappedRole = 'user';
      }

      user.value = {
        userId: loggedInUser.userId,
        id: loggedInUser.userId,
        email: loggedInUser.userEmail,
        role: mappedRole,
        firstName: loggedInUser.userFirstName,
        lastName: loggedInUser.userLastName,
        companyId: loggedInUser.companyId,
        roleId: loggedInUser.roleId,
        languagePreference: loggedInUser.userLanguagePreference,
        amountOfTokens: loggedInUser.amountOfTokens ?? 0,
        userCityId: loggedInUser.userCityId,
        userPostalCode: loggedInUser.userPostalCode,
        cityName: loggedInUser.cityName,
      };

      token.value = jwtToken || null;

      if (token.value != null) {
        localStorage.setItem('token', token.value);
      } else {
        localStorage.removeItem('token');
      }

      localStorage.setItem('user', JSON.stringify(user.value));

      return user.value;
    } catch (error) {
      const err = new Error('Ongeldige logingegevens');
      err.cause = error;
      throw err;
    }
  }

  async function loginAdmin(email, password) {
    if (email.trim() === "" || password.trim() === "") {
      throw new Error("Gelieve e-mail en wachtwoord in te vullen")
    }

    try {
      const response = await Api.loginAdmin(email.trim().toLowerCase(), password);

      const loggedInUser = response.user;
      const jwtToken = response.token;

      let mappedRole = null;

      if (loggedInUser.roleId === 1) {
        mappedRole = 'admin';
      } else if (loggedInUser.roleId === 2) {
        mappedRole = 'user';
      }

      user.value = {
        userId: loggedInUser.userId,
        id: loggedInUser.userId,
        email: loggedInUser.userEmail,
        role: mappedRole,
        firstName: loggedInUser.userFirstName,
        lastName: loggedInUser.userLastName,
        companyId: loggedInUser.companyId,
        roleId: loggedInUser.roleId,
        languagePreference: loggedInUser.userLanguagePreference,
        amountOfTokens: loggedInUser.amountOfTokens ?? 0,
      };
      token.value = jwtToken || null;

      if (token.value != null) {
        localStorage.setItem('token', token.value);
      } else {
        localStorage.removeItem('token');
      }

      localStorage.setItem('user', JSON.stringify(user.value));

      return user.value;
    } catch (error) {
      const err = new Error('Ongeldige logingegevens');
      err.cause = error;
      throw err;
    }
  }

  function logout() {
    user.value = null
    token.value = null
    localStorage.removeItem("user")
    localStorage.removeItem("token")
  }

  function hasRole(requiredRole) {
    if (user.value == null) {
      return false
    }

    return user.value.role === requiredRole
  }

  return {
    user,
    token,
    isAuthenticated,
    role,
    loginUser,
    loginAdmin,
    logout,
    hasRole
  }
})
