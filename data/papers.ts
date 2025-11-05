import type { Paper } from "../components/PaperCard";

export const papers: Paper[] = [
  {
    id: "attention-is-all-you-need",
    title: "Attention Is All You Need",
    authors: "Ashish Vaswani, Noam Shazeer, Niki Parmar, Jakob Uszkoreit, et al.",
    year: 2017,
    venue: "NeurIPS",
    summary:
      "Introduced the Transformer architecture built entirely on self-attention, removing recurrence and enabling massive parallelization.",
    keyIdeas: [
      "Scaled dot-product self-attention replaces recurrence",
      "Multi-head attention captures diverse relational subspaces",
      "Positional encodings inject order information into sequences",
    ],
    links: [
      { label: "arXiv", url: "https://arxiv.org/abs/1706.03762" },
      { label: "PDF", url: "https://arxiv.org/pdf/1706.03762" }
    ],
    tags: ["transformers", "nlp", "sequence-modeling"],
  },
  {
    id: "resnet",
    title: "Deep Residual Learning for Image Recognition",
    authors: "Kaiming He, Xiangyu Zhang, Shaoqing Ren, Jian Sun",
    year: 2015,
    venue: "CVPR",
    summary:
      "Popularized residual connections to train very deep CNNs, drastically improving accuracy and optimization stability.",
    keyIdeas: [
      "Identity skip-connections ease gradient flow",
      "Residual blocks learn residual functions F(x) + x",
      "Enables >100-layer networks with stronger generalization",
    ],
    links: [
      { label: "arXiv", url: "https://arxiv.org/abs/1512.03385" },
      { label: "PDF", url: "https://arxiv.org/pdf/1512.03385" }
    ],
    tags: ["vision", "cnn", "optimization"],
  },
  {
    id: "adam",
    title: "Adam: A Method for Stochastic Optimization",
    authors: "Diederik P. Kingma, Jimmy Ba",
    year: 2014,
    venue: "ICLR",
    summary:
      "Adaptive optimizer combining momentum and RMSProp; became a default choice for training deep networks.",
    keyIdeas: [
      "Estimates first and second moments of gradients",
      "Bias correction stabilizes early training",
      "Works well out-of-the-box across many tasks",
    ],
    links: [
      { label: "arXiv", url: "https://arxiv.org/abs/1412.6980" },
      { label: "PDF", url: "https://arxiv.org/pdf/1412.6980" }
    ],
    tags: ["optimization", "training"],
  },
  {
    id: "batchnorm",
    title: "Batch Normalization: Accelerating Deep Network Training by Reducing Internal Covariate Shift",
    authors: "Sergey Ioffe, Christian Szegedy",
    year: 2015,
    venue: "ICML",
    summary:
      "Normalization layer that stabilizes and accelerates training; became a standard component in many architectures.",
    keyIdeas: [
      "Normalize activations per mini-batch",
      "Learnable scale and shift restore representational power",
      "Acts as regularizer, enables higher learning rates",
    ],
    links: [
      { label: "arXiv", url: "https://arxiv.org/abs/1502.03167" },
      { label: "PDF", url: "https://arxiv.org/pdf/1502.03167" }
    ],
    tags: ["normalization", "training", "regularization"],
  },
  {
    id: "bert",
    title: "BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding",
    authors: "Jacob Devlin, Ming-Wei Chang, Kenton Lee, Kristina Toutanova",
    year: 2018,
    venue: "NAACL",
    summary:
      "Masked language modeling and next sentence prediction pretraining that set new SOTA across NLP tasks.",
    keyIdeas: [
      "Bidirectional Transformer encoder pretraining",
      "Masked language modeling objective",
      "Fine-tuning architecture for downstream tasks",
    ],
    links: [
      { label: "arXiv", url: "https://arxiv.org/abs/1810.04805" },
      { label: "PDF", url: "https://arxiv.org/pdf/1810.04805" }
    ],
    tags: ["nlp", "pretraining", "transformers"],
  },
];
