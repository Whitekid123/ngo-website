> Historical planning baseline. [Edition 3](RELEASE.md) supersedes the programme count, project catalogue, contact details and form behaviour below.

# VEWF website | Phase 2 and launch checklist

The prototype is suitable for review. It has no staff login, database, delivery service or production domain. The public-facing preview must stay out of search until launch. Keep private records, infrastructure credentials and personal data outside this repository.

## What is ready to review

- Homepage stories, seven filterable programme pages, About and governance, project directory, proposed school pilot, impact reporting approach and downloadable draft.
- Three local enquiry drafts with a privacy acknowledgement. A download never registers the visitor with VEWF.
- Mobile menu, keyboard navigation, reduced motion and compact landscape layouts. Custom 404 and 500 pages exist. Verify actual HTTP error responses on the selected host, including its handling of server failures.

## Phase 2 · core build

| Priority | Owner | Work and acceptance test |
|---|---|---|
| 1 | VEWF | Choose the official inbox, phone, domain and staff responsible for enquiries, publishing and safeguarding. Confirm volunteer eligibility and partner screening. Record approvals privately. |
| 2 | Engineering | Set up isolated staging, a private database and staff authentication with MFA. Separate editor, publisher and submission access. Verify that a content editor cannot view enquiries or publish unapproved drafts. |
| 3 | Engineering and VEWF | Build one complete enquiry path first. Validate on the server, prevent spam, record consent, save privately, issue a reference and notify the assigned staff member. Test success, invalid input, repeat submission, delivery failure, restricted access and deletion using synthetic records. Repeat for volunteer and partner forms. |
| 4 | Engineering | Add editing, preview, approval, publication, revision history and rollback for programmes, leadership, projects, news, events, resources and policies. Test that unpublished records and files cannot be retrieved publicly. Demonstrate a full publishing cycle to two staff members. |
| 5 | VEWF | Approve copy, design, leadership roles and portraits, reporting evidence, imagery rights and pilot visibility. Keep the 13 proposed projects as internal drafts by default. Review the school pilot before public release. Never count proposals as results. |
| 6 | VEWF and reviewers | Finalise privacy, retention, terms, cookies, safeguarding and volunteer policies. Publish approved versions and link them from relevant forms and the footer. |

## Phase 3 · verification and release

- Test real staff workflows on staging. Check accessibility, low-bandwidth performance, mobile devices, backups and a successful restore. Record sign-off and a rollback procedure.
- Verify domain ownership, HTTPS, authenticated mail and staff access. Set production metadata, canonical links, sitemap and indexing rules. Keep previews protected. Verify error handling, monitoring and all public forms after release.
- Obtain owner acceptance and hand over staff instructions and support contacts.

## Later activation

Keep payments, scholarship and other application uploads, applicant tracking, event registration and newsletters disabled until each has an owner, approved rules and end-to-end testing. Never collect bank details, identity documents or sensitive case histories through the enquiry drafts.

## Source decisions

The original website brief (pp. 1–3, 25–28, 81) provides the founding story and intended services. The developer handoff (pp. 3–8, 11–12, 14–20) distinguishes incorporation from earlier planning, spells out review requirements and separates the core build from optional activation. Its registration record supersedes the early brief’s pending status. The expanded palette and display type are prototype choices for approval.
