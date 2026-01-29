**End-to-End Mortgage Lifecycle Analytics Platform (France vs. India)**

- This project implements a comprehensive end-to-end mortgage lifecycle analytics platform designed to model, analyze, and compare residential mortgage systems across France and India, covering the full banking value chain from loan origination to servicing, delinquency management, recovery, and closure. The platform is structured to reflect real-world banking operations rather than simplified academic datasets, with a strong emphasis on regulatory discipline, process accuracy, and analytical usability.

- At the core of the project is a fully normalized relational database built in SQLite, architected to capture complex mortgage workflows across jurisdictions. The schema models borrower profiles, underwriting criteria, product structures, interest and amortization mechanisms, delinquency stages, recovery tools, institutional presence, and regulatory timelines. Special attention was paid to representing country-specific regulatory and operational differences while maintaining a consistent analytical structure for comparison.

- The project includes SQL-driven data pipelines to transform, clean, and standardize mortgage data, enabling cross-border comparative analytics. These pipelines support structured analysis of origination timelines, default progression patterns, recovery efficiency, and institutional maturity, allowing stakeholders to assess differences in risk management practices, compliance requirements, and market behavior across the two banking systems.

- To bridge the gap between technical data models and business users, a locally deployed Generative AI–powered analytics dashboard was implemented using Docker. The dashboard enables natural-language interaction with structured banking data, allowing users to generate insights, summaries, and comparative views without directly writing SQL queries.

- Throughout the project, DevOps and software engineering best practices were applied, including Git-based version control, modular SQL scripts, clear schema documentation, and reproducible containerized environments. The platform is designed to be scalable, auditable, and extensible, supporting future integration with BI tools, cloud-based analytics platforms, or additional geographies.

**- Tech Stack: SQL, SQLite, Docker, Generative AI, Git, VS Code, Data Modeling, Banking & Risk Analytics, Cross-Border Comparative Analysis**

