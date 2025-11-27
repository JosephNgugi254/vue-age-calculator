const { createApp } = Vue;

createApp({
    data() {
        return {
            userName: '',
            dateOfBirth: '',
            age: 0,
            showResult: false,
            nameError: '',
            dateError: ''
        };
    },
    computed: {
        isFormValid() {
            return this.userName.trim() !== '' && 
                   this.dateOfBirth !== '' && 
                   !this.nameError && 
                   !this.dateError;
        },
        isBirthdayToday() {
            if (!this.dateOfBirth) return false;
            
            const today = new Date();
            const birthDate = new Date(this.dateOfBirth);
            
            return today.getMonth() === birthDate.getMonth() && 
                   today.getDate() === birthDate.getDate();
        }
    },
    methods: {
        validateName() {
            const name = this.userName.trim();
            
            if (name === '') {
                this.nameError = 'Name is required';
            } else if (name.length < 2) {
                this.nameError = 'Name must be at least 2 characters long';
            } else if (!/^[a-zA-Z\s]+$/.test(name)) {
                this.nameError = 'Name can only contain letters and spaces';
            } else {
                this.nameError = '';
            }
        },
        
        validateDate() {
            const selectedDate = new Date(this.dateOfBirth);
            const today = new Date();
            
            if (this.dateOfBirth === '') {
                this.dateError = 'Date of birth is required';
            } else if (selectedDate > today) {
                this.dateError = 'Date of birth cannot be in the future';
            } else {
                this.dateError = '';
            }
        },
        
        calculateAge() {
            if (!this.isFormValid) return;
            
            const birthDate = new Date(this.dateOfBirth);
            const today = new Date();
            
            let calculatedAge = today.getFullYear() - birthDate.getFullYear();
            const monthDifference = today.getMonth() - birthDate.getMonth();
            
            // Adjust age if birthday hasn't occurred this year yet
            if (monthDifference < 0 || (monthDifference === 0 && today.getDate() < birthDate.getDate())) {
                calculatedAge--;
            }
            
            this.age = calculatedAge;
            this.showResult = true;
        }
    }
}).mount('#app');
