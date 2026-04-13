/**
 * SecureAccess Portal - Client-Side Validation
 * Handles real-time form validation and DOM manipulation
 */

(function ($) {
    'use strict';

    // Login form validation
    const LoginValidator = {
        init: function () {
            this.bindEvents();
        },

        bindEvents: function () {
            $('#loginForm').on('submit', this.handleSubmit.bind(this));
            $('#username').on('blur', this.validateUsername.bind(this));
            $('#password').on('input', this.validatePassword.bind(this));
        },

        handleSubmit: function (e) {
            const usernameValid = this.validateUsername();
            const passwordValid = this.validatePassword();

            if (!usernameValid || !passwordValid) {
                e.preventDefault();
                this.showError('Please fix the errors above before submitting.');
                return false;
            }

            this.showLoadingState();
        },

        validateUsername: function () {
            const username = $('#username').val().trim();
            const $field = $('#username');
            const $error = $('#usernameError');

            if (!username) {
                this.setInvalid($field, $error, 'Username is required.');
                return false;
            }

            if (username.length < 3) {
                this.setInvalid($field, $error, 'Username must be at least 3 characters.');
                return false;
            }

            this.setValid($field, $error);
            return true;
        },

        validatePassword: function () {
            const password = $('#password').val();
            const $field = $('#password');
            const $error = $('#passwordError');

            if (!password) {
                this.setInvalid($field, $error, 'Password is required.');
                return false;
            }

            if (password.length < 8) {
                this.setInvalid($field, $error, 'Password must be at least 8 characters.');
                return false;
            }

            this.setValid($field, $error);
            return true;
        },

        setInvalid: function ($field, $error, message) {
            $field.addClass('is-invalid').removeClass('is-valid');
            $error.text(message).show();
        },

        setValid: function ($field, $error) {
            $field.addClass('is-valid').removeClass('is-invalid');
            $error.hide();
        },

        showError: function (message) {
            $('#formError').text(message).slideDown();
        },

        showLoadingState: function () {
            $('#loginBtn').prop('disabled', true).html(
                '<span class="spinner-border spinner-border-sm me-2"></span>Signing in...'
            );
        }
    };

    // Dashboard dynamic loading via AJAX
    const Dashboard = {
        init: function () {
            this.loadUserStats();
            this.bindEvents();
            this.startAutoRefresh();
        },

        loadUserStats: function () {
            $.ajax({
                url: '/api/dashboard/stats',
                method: 'GET',
                success: function (data) {
                    $('#activeUsers').text(data.activeUsers);
                    $('#totalLogins').text(data.totalLogins);
                    $('#failedLogins').text(data.failedLogins);
                    $('#activeAlerts').text(data.activeAlerts);
                },
                error: function () {
                    console.error('Failed to load dashboard stats');
                }
            });
        },

        loadAuditLog: function (page) {
            $.ajax({
                url: '/api/audit/logs',
                method: 'GET',
                data: { page: page || 1, pageSize: 20 },
                success: function (data) {
                    Dashboard.renderAuditTable(data.logs);
                    Dashboard.renderPagination(data.totalPages, data.currentPage);
                }
            });
        },

        renderAuditTable: function (logs) {
            const $tbody = $('#auditTableBody');
            $tbody.empty();

            if (!logs || logs.length === 0) {
                $tbody.append('<tr><td colspan="5" class="text-center">No audit records found.</td></tr>');
                return;
            }

            logs.forEach(function (log) {
                const statusClass = log.eventType.includes('FAILED') ? 'text-danger' : 'text-success';
                $tbody.append(`
                    <tr>
                        <td>${Dashboard.formatDate(log.timestamp)}</td>
                        <td>${log.username}</td>
                        <td class="${statusClass}">${log.eventType}</td>
                        <td>${log.ipAddress}</td>
                        <td>${log.details || '-'}</td>
                    </tr>
                `);
            });
        },

        renderPagination: function (totalPages, currentPage) {
            const $pagination = $('#auditPagination');
            $pagination.empty();

            for (let i = 1; i <= totalPages; i++) {
                const active = i === currentPage ? 'active' : '';
                $pagination.append(`
                    <li class="page-item ${active}">
                        <a class="page-link" href="#" data-page="${i}">${i}</a>
                    </li>
                `);
            }
        },

        bindEvents: function () {
            $(document).on('click', '.page-link', function (e) {
                e.preventDefault();
                const page = $(this).data('page');
                Dashboard.loadAuditLog(page);
            });

            $('#searchAudit').on('input', function () {
                Dashboard.filterAuditTable($(this).val());
            });
        },

        filterAuditTable: function (query) {
            const lowerQuery = query.toLowerCase();
            $('#auditTableBody tr').each(function () {
                const text = $(this).text().toLowerCase();
                $(this).toggle(text.includes(lowerQuery));
            });
        },

        startAutoRefresh: function () {
            setInterval(function () {
                Dashboard.loadUserStats();
            }, 30000);
        },

        formatDate: function (dateStr) {
            const date = new Date(dateStr);
            return date.toLocaleString();
        }
    };

    // Initialize on document ready
    $(document).ready(function () {
        if ($('#loginForm').length) LoginValidator.init();
        if ($('#dashboardContainer').length) Dashboard.init();
    });

})(jQuery);
