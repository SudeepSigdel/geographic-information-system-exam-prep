# Unit 6: Spatial Data Infrastructure

**Syllabus:** U06 | **Teaching time:** 3 hours | **Exam role:** SDI definition/components, metadata, architecture, interoperability, legal issues

## U06-T01 SDI concepts, components and trends

**Priority:** P2 | **Study time:** 30 minutes | **PYQs:** 2079 Q12b, 2080 Q9

A **Spatial Data Infrastructure (SDI)** is the coordinated framework of data, metadata, standards, technologies, policies, institutions, and people that enables discovery, access, sharing, and effective use of geospatial information.

Core components are **fundamental datasets**, metadata/catalog services, standards, network and service technology, policies, institutional arrangements, capacity, and users. Critical success factors include governance, sustained funding, data stewardship, standardization, reliable services, clear access/licensing, current metadata, skills, and user-driven design.

```text
Users -> catalogue/discovery -> web services -> distributed datasets
              standards + policy + institutions support every layer
```

Trends include service-oriented and cloud platforms, APIs, open data, real-time sensors, 3D/4D data, analysis-ready data, and federated catalogues.

**Common mistakes:** Defining SDI as only a geoportal; listing hardware but omitting policy and institutions; assuming open access means no license.

**Quick recall:** Define SDI. List seven components. What makes an SDI sustainable? Portal versus infrastructure?

## U06-T02 Metadata and clearinghouses

**Priority:** P2 | **Study time:** 30 minutes | **PYQ:** 2080 Q9

**Metadata** is structured information describing a dataset or service so users can discover, evaluate, access, and correctly use it. Important elements include title, abstract, responsible party, dates, geographic extent, CRS, scale/resolution, lineage, quality, update frequency, constraints/license, distribution format, and contact.

A **clearinghouse** or catalogue indexes metadata and lets users search by text, place, time, theme, organization, or service type. It points to distributed resources rather than necessarily storing all source data.

**Common mistakes:** Saying metadata is just the filename; documenting only after project completion; omitting restrictions and quality; confusing data catalogue with database.

**Quick recall:** Four purposes of metadata? List eight elements. What does a clearinghouse do? Why record lineage?

## U06-T03 SDI interoperability, client-server architecture and technologies

**Priority:** P3 | **Study time:** 30 minutes

**Interoperability** is the ability of independent systems to exchange and meaningfully use data and services. It has syntactic, semantic, spatial/reference, organizational, and legal dimensions.

In client-server architecture, a client requests a map, features, tiles, catalogue records, or processing; servers authenticate, query data, execute logic, and return a standardized response. Common service ideas include map images, vector features, raster coverages, tiles, catalogues, and processing APIs.

```text
Browser/Desktop -> HTTP/API -> GIS service -> spatial database/files
                         -> catalogue and identity services
```

Caching improves map performance but requires invalidation when source data changes. Standards solve interface compatibility, while shared vocabularies and governance solve meaning and responsibility.

**Quick recall:** Define interoperability. Name five dimensions. Client versus server roles? Why are common formats insufficient for semantic interoperability?

## U06-T04 Legal aspects of SDI

**Priority:** P3 | **Study time:** 20 minutes

Legal and ethical issues include copyright and database rights, open licenses, privacy, personal and sensitive location data, national security, liability, attribution, access policy, data sovereignty, indigenous/community rights, and terms of service.

Good practice applies a clear license, data minimization, aggregation or masking where needed, role-based access for restricted layers, provenance, retention rules, and a disclaimer that matches actual quality. “Open” permits use under stated terms; it does not remove attribution or privacy duties.

**Quick recall:** Name six legal concerns. What is data minimization? Why can precise locations be sensitive? Open data versus public-domain data?

## Unit 6 rapid revision

- SDI is socio-technical: data plus metadata, standards, networks, policy, institutions, people, and capacity.
- Metadata supports discovery, evaluation, access, and use.
- Technical standards do not alone solve semantics, governance, or law.
- Access should be useful, licensed, secure, and privacy-aware.

**Linked resources:** Family `F-SDI` and Unit 6 practice filters.
