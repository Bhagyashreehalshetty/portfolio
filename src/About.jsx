// components/About.jsx
import React from "react";

export default function About() {
  return (
    <section className="about section-padding" id="section_2">
      <div className="container">
        <div className="row">
          <div className="col-lg-6 col-12">
            <img src="images/couple-working-from-home-together-sofa.jpg" className="about-image img-fluid" alt="" />
          </div>
          <div className="col-lg-6 col-12 mt-5 mt-lg-0">
            <div className="about-thumb">
              <div className="section-title-wrap d-flex justify-content-end align-items-center mb-4">
                <h2 className="text-white me-4 mb-0">My Story</h2>
                <img src="images/happy-bearded-young-man.jpg" className="avatar-image img-fluid" alt="" />
              </div>
              <h3 className="pt-2 mb-3">a little bit about Joshua</h3>
              <p>This one-page HTML portfolio is provided by TemplateMo. Based on Bootstrap v5.1.3.</p>
              <p>You are allowed to use this template for your websites but not redistribute it elsewhere.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}